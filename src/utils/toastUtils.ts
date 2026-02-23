/* eslint-disable prettier/prettier */
import { Toast } from 'native-base';
import { colors } from '../styles';
import { ToastColor } from '../styles/colors';

type ToastType = 'success' | 'warning' | 'failed';

interface ShowToastProps {
  message: string;
  type: ToastType;
  duration?: number;
  placement?: 'top' | 'bottom' | 'center';
  colorMode?: 'light' | 'dark';
}

export const showToast = ({
  message,
  type,
  duration = 3000,
  placement = 'top',
  colorMode,
}: ShowToastProps) => {
  const toastColors = {
    success: colorMode === 'dark' ? ToastColor.dark.success : ToastColor.light.success,
    warning: colorMode === 'dark' ? ToastColor.dark.warning : ToastColor.light.warning,
    failed: colorMode === 'dark' ? ToastColor.dark.failed : ToastColor.light.failed,
  };

  const toastTitles = {
    success: '    ✅     Success',
    warning: '    ⚠️     Warning',
    failed:  '    ❌     Error',
  };

  Toast.show({
    title: toastTitles[type],
    description: message,
    status: type === 'failed' ? 'error' : type,
    duration,
    placement,
    bgColor: toastColors[type],
    isClosable: true,
    avoidKeyboard: true,
    variant: 'solid',
    style: {
      borderRadius: 12,
      padding: 12,
      opacity: 0.95,
    },
  });
};
