import AgoraRTC, { IAgoraRTCClient, IAgoraRTCRemoteUser, UID } from "agora-rtc-sdk-ng";

import axios from 'axios';

export type RTC = {
    localAudioTrack: any | null;
    localVideoTrack: any | null;
    client: IAgoraRTCClient | null;
    compositor: any | null;
}

export type RTCClientOptions = {
    appId: string;
    channel: string;
    token: string | null;
    uid: number | null; // User ID
};

export const displayRemoteVideo = (user: any) => {
    const remotePlayerContainer = document.createElement("div");
    remotePlayerContainer.id = user.uid.toString();
    remotePlayerContainer.style.width = "430px";
    remotePlayerContainer.style.height = "480px";
    document.body.append(remotePlayerContainer);
    user?.videoTrack?.play(remotePlayerContainer);
}

export const getNumberOfUsersInChannel = async (channel: string, callback?: (audienceTotal: number) => void) => {
    const customerKey = process.env.NEXT_PUBLIC_AGORA_CUSTOMER_KEY
    // Customer secret
    const customerSecret = process.env.NEXT_PUBLIC_AGORA_CUSTOMER_SECRET
    // Concatenate customer key and customer secret and use base64 to encode the concatenated string
    const plainCredential = customerKey + ":" + customerSecret
    // Encode with base64
    const encodedCredential = Buffer.from(plainCredential).toString('base64')
    const authorizationField = "Basic " + encodedCredential

    try {
        const response = await axios.get(`https://api.sd-rtn.com/dev/v1/channel/user/${process.env.NEXT_PUBLIC_AGORA_APP_ID}/${channel}`, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': authorizationField
            },
        });

        callback?.(response.data.data.audience_total)
        return response.data;
    } catch (error) {
        console.error('Error during the API request:', error);
        throw error;
    }
}

export const handleRemoteUsers = (rtc: RTC, isHost: boolean, options: RTCClientOptions, onRemoteUserJoined?: (user: IAgoraRTCRemoteUser) => void, onAudioAutoPlayFailure?: () => void) => {


    rtc.client?.on("user-published", async (user: IAgoraRTCRemoteUser, mediaType: "video" | "audio") => {
        await rtc.client?.subscribe(user, mediaType);
        console.log("subscribe success");

        // getNumberOfUsersInChannel(options)

        if (mediaType === "video") {
            if (isHost) {
                const endpointTwo = rtc.compositor?.createInputEndpoint({
                    x: 480,
                    y: 270,
                    width: 320,
                    height: 180,
                    fit: "cover",
                });

                user?.videoTrack
                    ?.pipe(endpointTwo)
                    .pipe(user.videoTrack.processorDestination);
            } else {
                displayRemoteVideo(user);
            }
        }

        if (mediaType === "audio") {
            // user?.audioTrack?.play()

            if (!user?.audioTrack?.isPlaying) {
                onAudioAutoPlayFailure?.()
            }
        }

        onRemoteUserJoined?.(user)
    });

    rtc.client?.on("user-unpublished", (user: any) => {
        const remotePlayerContainer = document.getElementById(
            user?.uid.toString()
        );
        if (remotePlayerContainer) {
            remotePlayerContainer.remove();
        }
    });
}



export const initializeAgoraRTCClient = async (rtc: RTC, isHost: boolean, options: RTCClientOptions) => {
    const { default: AgoraRTC } = await import(
        "agora-rtc-sdk-ng"
    );

    const { default: VideoCompositingExtension } = await import(
        "agora-extension-video-compositor"
    );

    rtc.client = AgoraRTC.createClient({
        mode: "live",
        codec: "h264",
        role: isHost ? "host" : "audience",
    });

    const extension = new VideoCompositingExtension();
    AgoraRTC.registerExtensions([extension]);
    rtc.compositor = extension.createProcessor();

    // handleRemoteUsers(rtc, isHost, options);

    return rtc;
}

export const createAndPublishLocalTracks = async (rtc: RTC) => {
    const { default: AgoraRTC } = await import("agora-rtc-sdk-ng");

    // Dynamically get the screen dimensions
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    const sourceVideoTrackOne = await AgoraRTC.createCameraVideoTrack({
        "facingMode": "user",
    });
    const sourceAudioTrackOne = await AgoraRTC.createMicrophoneAudioTrack();

    // Create input endpoint with dynamic dimensions
    const endpointOne = rtc.compositor?.createInputEndpoint({
        x: 0,
        y: 0,
        width: screenWidth,
        height: screenHeight,
        fit: "cover",
    });

    sourceVideoTrackOne
        .pipe(endpointOne)
        .pipe(sourceVideoTrackOne.processorDestination);

    const canvas = document.createElement("canvas");
    canvas.width = screenWidth;
    canvas.height = screenHeight;

    rtc.localVideoTrack = AgoraRTC.createCustomVideoTrack({
        mediaStreamTrack: canvas.captureStream().getVideoTracks()[0],
        "height": screenHeight,
        "width": screenWidth,
    });

    // Set output options with dynamic dimensions
    rtc.compositor.setOutputOptions(screenWidth, screenHeight, 15);
    await rtc.compositor.start();

    rtc.localVideoTrack
        .pipe(rtc.compositor)
        .pipe(rtc.localVideoTrack.processorDestination);

    rtc.localAudioTrack = sourceAudioTrackOne;

    // await rtc.client?.publish([rtc.localVideoTrack, rtc.localAudioTrack]);
};

export const publishStream = async (rtc: RTC) => {
    await rtc.client?.publish([rtc.localVideoTrack, rtc.localAudioTrack]);
};

export const unPublishStream = async (rtc: RTC, onSuccess?: () => void) => {
    await rtc?.client?.unpublish([rtc.localVideoTrack, rtc.localAudioTrack])
    await rtc?.client?.leave();
    onSuccess?.();
};

export const leaveChannel = async (rtc: RTC, uid: number, onSuccess?: () => void) => {
    // if (rtc.localAudioTrack) {
    //     rtc.localAudioTrack.close();
    //     rtc.localAudioTrack = null;
    // }

    // if (rtc.localVideoTrack) {
    //     rtc.localVideoTrack.close();
    //     rtc.localVideoTrack = null;
    // }

    // const localPlayerContainer = document.getElementById(uid.toString());
    // if (localPlayerContainer) {
    //     localPlayerContainer.remove();
    // }

    rtc?.client?.remoteUsers.forEach(() => {
        const playerContainer = document.getElementById(uid.toString());
        if (playerContainer) {
            playerContainer.remove();
        }
    });

    try {
        unPublishStream(rtc, onSuccess)
        console.log("Left the channel.");
    } catch (error) {
        console.error("Error leaving the channel:", error);
    }
}



export const joinAsHost = async (rtc: RTC, options: RTCClientOptions, onSuccess?: () => void) => {
    const { appId, channel, token, uid } = options;
    try {
        await rtc.client?.join(appId, channel, token, uid);
        rtc.client?.setClientRole("host");
        await createAndPublishLocalTracks(rtc);
        // displayLocalVideo(rtc);
        onSuccess?.()
        console.log("Host joined and published tracks.");
    } catch (error) {
        console.error("Error joining as host:", error)
    }
};

export const publishStreamToFacebook = async (channel: string, rtmpUrl: string, hostUid: number) => {
    try {
        const response = await axios.post('http://localhost:5000/live/fb', { channel, rtmpUrl, hostUid }, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        console.log('Response data:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error during the API request:', error);
        throw error;
    }
}

export const unPublishFacebookStream = async () => {
    try {
        const response = await axios.delete('http://localhost:5000/live/fb', {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        console.log('Response data:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error during the API request:', error);
        throw error;
    }
}


export const joinAsAudience = async (rtc: RTC, options: RTCClientOptions, onSuccess?: () => void) => {
    const { appId, channel, token, uid } = options;

    try {
        await rtc.client?.join(appId, channel, token, uid);
        rtc.client?.setClientRole("audience", { level: 1, });

        // disableJoinButtons();
        onSuccess?.();
        console.log("Audience joined.");
    } catch (error) {
        console.error("Error joining as host:", error)
    }
}



