import React, { useEffect, useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Header from '../../../../../componentsV2/headers/Header';
import Stack from '@mui/material/Stack';
import ProgressTracker from '../../../../../components/ProgressTracker';
import { Overline, Paragraph } from '../../../../../theme/text-variants';
import { colorTokens } from '../../../../../theme/color-tokens';
import FacebookIcon from '@/img/facebook.svg';
import { colors } from '../../../../../theme/colors';
// import SwitchButton from '../../../../../componentsV2/buttons/SwitchButton';
// import { GetServerSideProps } from 'next/types';
// import { parse } from 'cookie';
import { useRouter } from 'next/router';
import ContainedButton from '@/componentsV2/buttons/ContainedButton';
import Divider from '@mui/material/Divider';
// import Avatar from '@/componentsV2/Avatar';
import ListItem from '@/componentsV2/lists/ListItem';
// import { List } from '@mui/material';
import { useShopBySlug } from '../../../../../api';

const theme = createTheme({});

const SelectPlatforms = ({ fbPageTokens }: { fbPageTokens: { access_token: string; id: string; name: string; profile_picture: string }[] }) => {

    const { query, push, pathname } = useRouter();
    const { shop } = useShopBySlug(query?.shopSlug as string);

    const [selectedPages, setSelectedPages] = useState<{ "fb": { on: Boolean; page: string }, "yt": { on: Boolean; pages: string[] }, "tiktok": { on: Boolean; pages: string[] } }>({
        fb: {
            on: Boolean(query?.fbPage),
            page: shop?.fbPageId?.[0] as string
        },
        yt: {
            on: false,
            pages: []
        },
        tiktok: {
            on: false,
            pages: []
        }
    });



    return (
        <ThemeProvider theme={theme}>
            <Stack gap="16px">
                <Header title="Select Platforms" shadow onBack={() => push({
                    pathname: `/${query?.shopSlug}/shows/create`,
                    query: {
                        ...query,
                        fbPage: selectedPages.fb.on ? shop?.fbPageId?.[0] as string : ""
                    }
                })} />
                <ProgressTracker containerStyle={{ padding: "0px 16px" }} currentValue={2} totalCount={4} hideText />
                <Stack px="16px" gap="16px">
                    <Stack gap="16px">
                        <Overline size="sm" color={colorTokens.textDefault}>MULTISTREAM</Overline>
                        <Paragraph size="sm" color={colorTokens.textSubtle}>Jatango can cast your livestream to multiple platforms at once. Select which platforms you want this show to be streamed on.</Paragraph>
                    </Stack>
                    <Stack>
                        <ListItem
                            sx={{ backgroundColor: colors.white }}
                            selected={Boolean(selectedPages.fb.on)}
                            onClick={() => {
                                setSelectedPages((prev) => {
                                    const newSelected = {
                                        ...prev,
                                        fb: {
                                            ...prev.fb,
                                            on: !prev.fb.on
                                        }
                                    };

                                    // push({
                                    //     pathname: pathname,
                                    //     query: {
                                    //         ...query,
                                    //         fbPage: newSelected.fb.on ? shop?.fbPageId?.[0] as string : ""
                                    //     }
                                    // }, undefined, { shallow: true });

                                    return newSelected;
                                });
                            }}
                            startIcon={<FacebookIcon />}
                            option="Facebook"
                            variant="toggle"
                        />

                        <Divider />
                        {/* <List sx={{ padding: "0" }}>
                            {

                                selectedPages?.fb.on && fbPageTokens?.map(({ id, profile_picture, name }) => (
                                    <Stack key={id}>
                                        <ListItem onClick={() => {
                                            setSelectedPages((prev) => ({
                                                ...prev,
                                                fb: {
                                                    on: true,
                                                    page: id
                                                }
                                            }));
                                        }}
                                            selected={selectedPages?.fb?.page === id} sx={{ backgroundColor: colors.gray10 }} textStyles={{ fontWeight: "400", fontSize: "14px" }} startIcon={<Avatar size="md" src={profile_picture} />} option={name} size="large" variant="radio" />
                                        <Divider />
                                    </Stack>
                                ))
                            }
                        </List> */}
                    </Stack>
                </Stack>
            </Stack>
            <Stack position="fixed" width="calc(100% - 32px)" left="16px" bottom="32px">
                <ContainedButton onClick={() => {
                    push({
                        pathname: `/${query?.shopSlug}/shows/create/${query?.showSlug}/add-host`,
                        query: {
                            ...query,
                            fbPage: selectedPages.fb.on ? selectedPages.fb.page : ""
                        }
                    })
                }}>Continue</ContainedButton>
            </Stack>
        </ThemeProvider>
    )
}

export default SelectPlatforms;

// export const getServerSideProps: GetServerSideProps = async ({ req }) => {
//     const cookies = parse(req.headers.cookie || '');
//     const fbPageTokens = cookies.fb_page_tokens ? JSON.parse(cookies.fb_page_tokens) : null;

//     return {
//         props: {
//             fbPageTokens,
//         },
//     };
// };