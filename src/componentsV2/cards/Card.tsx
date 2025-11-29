import React, { FC } from 'react';
import MUICard, { CardProps as MUICardProps } from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import { colors } from '../../theme/colors';
import { Stack } from '@mui/material';
import { Overline } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import TextButton from '../buttons/TextButton';

interface CardProps extends MUICardProps {
  padding?: string;
  header?: {
    title: string;
    backgroundColor: string;
    button?: {
      text: string;
      onClick: () => void;
    };
  };
}

interface HeaderProps {
  backgroundColor?: string;
  button?: boolean;
}

interface CardContentProps {
  padding?: string;
}

const Card: FC<CardProps> = ({ children, padding, header, ...props }) => {
  return (
    <StyledCard {...props}>
      {header && (
        <Header backgroundColor={header?.backgroundColor} button={Boolean(header?.button?.text)}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" width="100%">
            <Overline size="md" color={colorTokens.textOnImage}>
              {header?.title}
            </Overline>
            {Boolean(header?.button?.text) && <TextButton size="small" onClick={() => header?.button?.onClick?.()}>{header?.button?.text}</TextButton>}
          </Stack>
        </Header>
      )}
      <CardContent padding={padding}>{children}</CardContent>
    </StyledCard>
  );
};

export default Card;

const StyledCard = styled(MUICard)<CardProps>(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  // gap: '8px',
  borderRadius: '8px',
  background: colors.white,
  boxShadow: '0px 2px 8px 0px rgba(86, 88, 114, 0.22)',

  ['& *']: {
    boxSizing: 'border-box'
  }
}));

const CardContent = styled(Stack)<CardContentProps>(({ padding }) => ({
  padding: padding ?? '0px',
  width: "100%"
}));

const Header = styled(Stack)<HeaderProps>(({ backgroundColor, button }) => ({
  width: '100%',
  padding: `${button ? '4px' : '8px'} 16px`,
  backgroundColor: backgroundColor
}));
