import React, { FC, useEffect, useRef, useState } from 'react';
import { createTheme, styled, ThemeProvider } from '@mui/material/styles';
import Box from '@mui/material/Box';
import { colorTokens } from '@/theme/color-tokens';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import Stack from '@mui/material/Stack';
import { colors } from '@/theme/colors';
import Tag from '@/componentsV2/Tag';
import UsersIcon from '@/img/users.svg';
import IconButton from '@/componentsV2/buttons/IconButtons/IconButton';
import Countdown from '@/componentsV2/liveshow/Countdown';
import AlertDialog from '@/components/Dialogs/AlertDialog';
import { fontWeight, Paragraph } from '@/theme/text-variants';
import { useRouter } from 'next/router';
import EndLiveButton from '@/componentsV2/buttons/EndLiveButton';
import GoLiveFab from '@/componentsV2/buttons/GoLiveFab';
import EndCountdownFab from '@/componentsV2/buttons/EndCountdownFab';
import RoutingLoaderLayout from '@/layouts/RoutingLoaderLayout';
import SwitchButton from '@/componentsV2/buttons/SwitchButton';
import ActionsContainer from '@/componentsV2/liveshow/ActionsContainer';
import NotificationsIcon from '@/img/notifications-filled-shadow.svg';
import NotificationsOffIcon from '@/img/notifications-off-filled-shadow.svg';
import ViewersBottomSheet from '@/componentsV2/liveshow/ViewersBottomSheet';
import { getNumberOfUsersInChannel, initializeAgoraRTCClient, joinAsHost, leaveChannel, publishStream, RTC, RTCClientOptions } from '../../../../../lib/live';
import { GetServerSideProps } from 'next/types';

const theme = createTheme({});

interface LiveShowPageProps {
  token: string;
};

const LiveShowPage: FC<LiveShowPageProps> = ({ }) => {

  const { push, query } = useRouter();

  const [countingDown, setCountingDown] = useState(false);
  const [streamStarted, setStreamStarted] = useState(false);
  const [endingLiveShow, setEndingLiveShow] = useState(false);
  const [manageViewersOpen, setManageViewersOpen] = useState(false);
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [audienceNumber, setAudienceNumber] = useState(0);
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
  //   uid: parseInt(query?.uid as string), // User ID
  //   // uid: 44444
  // };

  // const rtc: RTC = useRef<{
  //   localAudioTrack: any | null;
  //   localVideoTrack: any | null;
  //   client: any | null;
  //   compositor: any | null;
  // }>({
  //   localAudioTrack: null,
  //   localVideoTrack: null,
  //   client: null,
  //   compositor: null,
  // }).current;


  // useEffect(() => {
  //   initializeAgoraRTCClient(rtc, true, options)
  //     .then(() => {
  //       joinAsHost(rtc, options, displayLocalVideo);
  //     })
  // }, []);


  // useEffect(() => {
  //   if (!options.channel) return;

  //   const interval = setInterval(() => {
  //     getNumberOfUsersInChannel(options.channel, (audienceTotal: number) => setAudienceNumber(audienceTotal));
  //   }, 3000); // Run every 3 seconds

  //   return () => {
  //     clearInterval(interval);
  //   };
  // }, [options.channel]);

  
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
          joinAsHost(rtc, options, displayLocalVideo)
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
              role: "host",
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


  const startCountdown = () => setCountingDown(true);
  const cancelCountdown = () => {
    setCountingDown(false);
    setStreamStarted(false);
  };


  function displayLocalVideo() {
    const localPlayerContainer = document.getElementById("local-player");

    rtc?.localVideoTrack?.play(localPlayerContainer);
    // rtc?.localVideoTrack?.setMuted(false);
    // rtc?.localAudioTrack?.play();
  }

  const toggleNotifications = () => setNotificationsOn((prev) => !prev);

  const renderActionButtons = () => {
    if (!streamStarted && !countingDown) {
      return <GoLiveFab onClick={() => {
        startCountdown()
      }} />;
    } else if (countingDown) {
      return (
        <Stack alignItems="center" justifyContent="center">
          <EndCountdownFab onClick={cancelCountdown} />
        </Stack>
      );
    }
    return null;
  };

  const renderHeaderContent = () => {
    switch (true) {
      case !streamStarted && !countingDown:
        return (
          <Stack zIndex={6000} position="fixed" top="0" left="16px" direction="row" p="8px 16px 8px 0px" height="32px" alignItems="center">
            <BackArrow onClick={() => window.location.assign(`/${query.shopSlug}/shows/${query.showSlug}?uid=${query?.uid as string}`)} width="24px" height="24px" />
          </Stack>
        );
      case streamStarted:
        return (
          <>
            <Stack zIndex={6000} position="fixed" direction="row" top="0" width="calc(100% - 16px)" p="8px 16px 8px 0px" height="32px" alignItems="center" justifyContent="flex-end" gap="16px">
              <Stack position="absolute" left={notificationsOn ? "16px" : "13px"}>
                {notificationsOn ? (
                  <NotificationsIcon onClick={toggleNotifications} width="24px" height="24px" />
                ) : (
                  <NotificationsOffIcon onClick={toggleNotifications} width="24px" height="24px" />
                )}
              </Stack>
              <Tag
                label={audienceNumber?.toString() ?? "0"}
                size="md"
                icon={<StyledUsersIcon />}
                variant="alert"
                dark
                onClick={() => setManageViewersOpen(true)}
              />
              <EndLiveButton
                size="small"
                onClick={() => setEndingLiveShow(true)}
              />
            </Stack>
            <ActionsContainer />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <RoutingLoaderLayout>
      <ThemeProvider theme={theme}>
        <AlertDialog
          open={endingLiveShow}
          handleClose={() => setEndingLiveShow(false)}
          handleSubmit={() => {
            leaveChannel(rtc, options.uid as number, () => {
              window.location.assign(`/${query.shopSlug}/shows?uid=${query?.uid as string}`)
            })
          }}
          heading="Ending Live Show"
          successButton="End Show"
          closeButton="Cancel"
        >
          <Stack gap="8px">
            <Paragraph size="md" color={colorTokens.textDefault}>
              You are about to end this live show.
            </Paragraph>
            <Paragraph size="md" color={colorTokens.textDefault}>
              This show will be saved to your profile unless you indicate otherwise:
            </Paragraph>
            <Stack direction="row" p="0px 4px" justifyContent="space-between" alignItems="center">
              <Paragraph size="sm" fontWeight={"bold" as fontWeight}>
                Save Show
              </Paragraph>
              <SwitchButton checked />
            </Stack>
          </Stack>
        </AlertDialog>
        <LocalPlayerContainer>
          {renderHeaderContent()}
          <Countdown
            startingCount={3}
            started={countingDown}
            start={setCountingDown}
            onCountdownEnd={() => {
              // joinAsHost(rtc, options, () => {
              //   displayLocalVideo();
              //   setStreamStarted(true);
              // })
              publishStream(rtc)
                .then(() => setStreamStarted(true))
            }}
          />
          <LocalPlayer id="local-player">
          </LocalPlayer>
        </LocalPlayerContainer>
        <Box position="fixed" zIndex={6000} width="calc(100% - 32px)" bottom="16px" p="0px 16px">
          {renderActionButtons()}
        </Box>
        <ViewersBottomSheet
          title="Manage Viewers"
          sellerView
          leftButton={
            <IconButton onClick={() => setManageViewersOpen(false)}>
              <ArrowBackRoundedIcon />
            </IconButton>
          }
          open={manageViewersOpen}
          onClose={() => setManageViewersOpen(false)}
        />
      </ThemeProvider>
    </RoutingLoaderLayout>
  );
};

export default LiveShowPage;

const LocalPlayerContainer = styled(Box)(() => ({
  height: '100vh',
  width: '100vw',
  backgroundColor: 'black',
  position: 'relative',
  color: colors.white,
  oveflow: "hidden"
}));

const LocalPlayer = styled(Box)(() => ({
  height: "100vh",
  width: "100vw",
  overflow: "hidden"
}))

const BackArrow = styled(ArrowBackRoundedIcon)(() => ({
  fill: colors.white,
  filter: 'drop-shadow(0px 0px 4px #000)',
}));

const StyledUsersIcon = styled(UsersIcon)(() => ({
  width: "20px",
  height: "20px",
}))


export const getServerSideProps: GetServerSideProps<any> = async (context) => {
  const { query, req } = context;

  const showSlug = query.showSlug as string;
  const uid = query.uid as string;

  // Get the origin from the request headers (works on both local and production)
  const origin = req.headers.host;

  // Construct the base URL dynamically
  const baseUrl = `http://${origin}`; // Use `https` if your site is deployed with HTTPS

  if (showSlug && uid) {
    try {
      const response = await fetch(`${baseUrl}/api/live/create-rtc-token`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          channelName: showSlug,
          uid: parseInt(uid),
          role: "host",
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch token: ${response.statusText}`);
      }

      const data = await response.json();

      console.log(data.token); // Debugging
      return {
        props: {
          token: data.token,
        },
      };
    } catch (error) {
      console.error("Error fetching token:", error);
      return {
        props: {},
      };
    }
  } else {
    return {
      props: {},
    };
  }
};

