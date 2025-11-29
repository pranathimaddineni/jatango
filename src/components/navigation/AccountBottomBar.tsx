import React, { FC } from 'react';
import { BottomBarItem } from './BottomBar/components/BottomBarItem';
import { User } from '@jatango/icons';
import BottomBar from './BottomBar';
import { useTranslation } from 'next-i18next';
import { FlexProps } from '@jatango/design';

export type AccountBottomBarProps = FlexProps;

const AccountBottomBar: FC<AccountBottomBarProps> = (props) => {
  const { t } = useTranslation('navigation');
  return (
    <BottomBar {...props}>
      <BottomBarItem icon={User} label={t('pages.shops')} to="/account" />
    </BottomBar>
  );
};

export default AccountBottomBar;
