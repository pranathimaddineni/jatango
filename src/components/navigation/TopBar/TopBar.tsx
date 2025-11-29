import React, { FC, ReactElement } from 'react';
import MobileTopBar from './components/MobileTopBar';
import { FlexProps } from '@jatango/design';

export type TopBarBaseProps = {
  hasPrevious?: boolean;
  previousTitle?: string;
  onBack?: () => void;
  title?: string;
  buttonRight?: ReactElement;
  hide?: boolean;
};

export type TopBarProps = FlexProps & TopBarBaseProps;

const TopBar: FC<TopBarProps> = (props) => <MobileTopBar {...props} />;

export default TopBar;
