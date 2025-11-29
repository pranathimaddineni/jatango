import * as React from 'react';
import { InputBaseComponentProps } from '@mui/material/InputBase';
import { colors } from '../../../theme/colors';
import { colorTokens } from '../../../theme/color-tokens';

const StripeInput = React.forwardRef<any, InputBaseComponentProps>(function StripeInput(props, ref) {
  const { component: Component, options, ...other } = props;
  const [mountNode, setMountNode] = React.useState<any | null>(null);

  React.useImperativeHandle(
    ref,
    () => ({
      focus: () => mountNode.focus()
    }),
    [mountNode]
  );

  return (
    <Component
      onReady={setMountNode}
      options={{
        ...options,
        style: {
          base: {
            color: colors.black,
            fontSize: '16px',
            fontWeight: '400',
            lineHeight: '18px',
            fontFamily: 'Inter, sans-serif',
            '::placeholder': {
              color: colorTokens.textPlaceholder,
              fontSize: '14px'
            }
          },
          invalid: {
            color: colors.red900
          }
        }
      }}
      {...other}
    />
  );
});

export default StripeInput;
