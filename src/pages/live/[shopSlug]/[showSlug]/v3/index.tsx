import React, { FC, useEffect, useRef, useState } from 'react';
import { createTheme, styled, ThemeProvider } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { colors } from '@/theme/colors';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import Tag from '@/componentsV2/Tag';
import UsersIcon from '@/img/users.svg';
import ActionsContainer from '@/componentsV2/liveshow/ActionsContainer';
import { useRouter } from 'next/router';
import RoutingLoaderLayout from '@/layouts/RoutingLoaderLayout';
import ViewersBottomSheet from '@/componentsV2/liveshow/ViewersBottomSheet';
import IconButton from '@/componentsV2/buttons/IconButtons/IconButton';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { getNumberOfUsersInChannel, handleRemoteUsers, initializeAgoraRTCClient, joinAsAudience, leaveChannel, RTC, RTCClientOptions } from '../../../../../lib/live';
import { IAgoraRTCRemoteUser } from 'agora-rtc-sdk-ng';
import VolumeOffRoundedIcon from '@mui/icons-material/VolumeOffRounded';
import { colorTokens } from '@/theme/color-tokens';

const theme = createTheme({});

interface LiveShowPageProps {
  token: string;
  uid: number;
};

const LiveShowPage: FC<LiveShowPageProps> = ({ }) => {

  const { push, query } = useRouter();

  const [seeViewersOpen, setSeeViewersOpen] = useState(false);
  const [audienceNumber, setAudienceNumber] = useState(0);
  const [remoteUser, setRemoteUser] = useState<IAgoraRTCRemoteUser>();
  const [audioAutoplayFailed, setAudioAutoplayFailed] = useState(false);
  const [options, setOptions] = useState<RTCClientOptions>({
    appId: process.env.NEXT_PUBLIC_AGORA_APP_ID as string, // Your app ID
    channel: query.showSlug as string, // Channel name
    token: null,
    uid: null
  })

  // const options: RTCClientOptions = {
  //   appId: process.env.NEXT_PUBLIC_AGORA_APP_ID as string, // Your app ID
  //   channel: query.showSlug as string, // Channel name
  //   token: token,
  //   uid: 1234
  // };

  const rtc: RTC = useRef<{
    localAudioTrack: any | null;
    localVideoTrack: any | null;
    client: any | null;
    compositor: any | null;
  }>({
    localAudioTrack: null,
    localVideoTrack: null,
    client: null,
    compositor: null,
  }).current;

  useEffect(() => {
    if (options.token && options.uid) {
      initializeAgoraRTCClient(rtc, false, options)
        .then(() => {
          joinAsAudience(rtc, options)
          handleRemoteUsers(rtc, false, options, (user) => {
            setRemoteUser(user)
          }, () => setAudioAutoplayFailed(true))
        })
    }

  }, [options.token, options.uid]);


  useEffect(() => {
    const fetchToken = async () => {
      if (!query.showSlug) return;


      const uid = Math.floor(Math.random() * 10000);

      try {
        const response = await fetch(`${window.location.origin}/api/live/create-rtc-token`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            channelName: query.showSlug,
            uid: uid,
            role: "audience",
          }),
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch token: ${response.statusText}`);
        }

        const data = await response.json();
        setOptions((prev: RTCClientOptions) => {
          return {
            ...prev,
            token: data.token,
            uid: uid
          }
        });
      } catch (error) {
        console.error("Error fetching token:", error);
      }
    };

    fetchToken();
  }, [query.showSlug]);



  useEffect(() => {
    if (!options.channel) return;

    const interval = setInterval(() => {
      getNumberOfUsersInChannel(options.channel, (audienceTotal: number) => setAudienceNumber(audienceTotal));
    }, 3000); // Run every 3 seconds

    return () => {
      clearInterval(interval);
    };
  }, [options.channel]);


  return (
    <RoutingLoaderLayout>
      <ThemeProvider theme={theme}>
        <LocalViewerContainer>
          <Stack position="fixed" zIndex="6000" top="30%" left="50%" style={{ transform: "translate(-50%, -50%)" }}>
            {
              audioAutoplayFailed && (
                <SoundButton onClick={() => {
                  remoteUser?.audioTrack?.play();
                  setAudioAutoplayFailed(false)
                }}>
                  <Stack alignItems="center" gap="8px">
                    <VolumeOffRoundedIcon />
                    Sound Off
                  </Stack>
                </SoundButton>
              )
            }
          </Stack>
          <Stack id="audience-view-topbar" direction="row" p="8px 16px" height="32px" alignItems="center" position="fixed" zIndex="6000" width="calc(100% - 32px)">
            <Stack direction="row" gap="16px" width="100%" alignItems="center" justifyContent="flex-end">
              <Tag label={audienceNumber?.toString() ?? "0"} size="md" icon={<StyledUsersIcon />} variant="alert" dark onClick={() => setSeeViewersOpen(true)} />
              <CloseRoundedIcon onClick={() => {
                leaveChannel(rtc, options.uid as number, () => {
                  push("/")
                })
              }} />
            </Stack>
          </Stack>
          <ActionsContainer />
          <LocalViewer id="local-viewer">
            <audio id="local-audio" />
          </LocalViewer>
        </LocalViewerContainer>
        <ViewersBottomSheet
          open={seeViewersOpen}
          onClose={() => setSeeViewersOpen(false)}
          leftButton={
            <IconButton onClick={() => setSeeViewersOpen(false)}>
              <ArrowBackRoundedIcon />
            </IconButton>
          }
        />
      </ThemeProvider>
    </RoutingLoaderLayout>
  );
};

export default LiveShowPage;


// This will be replaced therefore did not make this into a separate component
const LocalViewerContainer = styled(Box)(() => ({
  height: '100vh',
  width: '100vw',
  backgroundColor: 'black',
  position: 'relative',
  color: colors.white,
  overflow: 'hidden'
}));

const LocalViewer = styled(Box)(() => ({
  height: "100vh",
  width: "100vw",
  overflow: "hidden"
}))

const StyledUsersIcon = styled(UsersIcon)(() => ({
  width: "20px",
  height: "20px",
}))

const SoundButton = styled("button")(() => ({
  backgroundColor: "rgba(255, 255, 255, 0.75)",
  border: "none",
  borderRadius: "8px",
  height: "auto",
  padding: "8px",
  width: "120px",
  fontFamily: "Inter",
  fontWeight: "bold",
  fontSize: "14px",
  color: colorTokens.iconAlert,

  '& svg': {
    width: "70px",
    height: "70px",
  }

}))

// export const getServerSideProps: GetServerSideProps<any> = async (context) => {
//   const { query, req } = context;

//   const showSlug = query.showSlug as string;
//   const uid = parseInt(v4());

//   // Get the origin from the request headers (works on both local and production)
//   const origin = req.headers.host;

//   // Construct the base URL dynamically
//   const baseUrl = origin?.includes('localhost') ? `http://${origin}` : `https://${origin}`;

//   if (showSlug && uid) {
//     try {
//       const response = await fetch(`${baseUrl}/api/live/create-rtc-token`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           channelName: showSlug,
//           uid: uid,
//           role: "audience",
//         }),
//       });

//       if (!response.ok) {
//         throw new Error(`Failed to fetch token: ${response.statusText}`);
//       }

//       const data = await response.json();

//       console.log(data.token); // Debugging
//       return {
//         props: {
//           token: data.token,
//           uid: uid
//         },
//       };
//     } catch (error) {
//       console.error("Error fetching token:", error);
//       return {
//         props: {},
//       };
//     }
//   } else {
//     return {
//       props: {},
//     };
//   }
// };