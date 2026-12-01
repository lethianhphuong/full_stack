import { alpha } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// ----------------------------------------------------------------------
// Chiều cao field giống qla-webapp (antd controlHeight = 32px).
// Áp cho mọi ô outlined một dòng: TextField, Select, Autocomplete, ô ngày.
// 32 = line-height ô nhập (1.4375em = 23px) + padding 4.5px × 2.
// ----------------------------------------------------------------------

export const FIELD_HEIGHT = 32;
const INPUT_PADDING_Y = '4.5px';

// ----------------------------------------------------------------------

export function input(theme: Theme) {
  return {
    MuiInputBase: {
      styleOverrides: {
        root: {
          '&.Mui-disabled': {
            '& svg': {
              color: theme.palette.text.disabled,
            },
          },
        },
        input: {
          '&::placeholder': {
            opacity: 1,
            color: theme.palette.text.disabled,
          },
        },
      },
    },
    MuiInput: {
      styleOverrides: {
        underline: {
          '&:before': {
            borderBottomColor: alpha(theme.palette.grey[500], 0.56),
          },
          '&:after': {
            borderBottomColor: theme.palette.text.primary,
          },
        },
      },
    },
    MuiFilledInput: {
      styleOverrides: {
        root: {
          borderRadius: theme.shape.borderRadius,
          backgroundColor: alpha(theme.palette.grey[500], 0.08),
          '&:hover': {
            backgroundColor: alpha(theme.palette.grey[500], 0.16),
          },
          '&.Mui-focused': {
            backgroundColor: alpha(theme.palette.grey[500], 0.16),
          },
          '&.Mui-disabled': {
            backgroundColor: theme.palette.action.disabledBackground,
          },
        },
        underline: {
          '&:before, :after': {
            display: 'none',
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        input: {
          paddingTop: INPUT_PADDING_Y,
          paddingBottom: INPUT_PADDING_Y,
        },
        multiline: {
          // Ô nhiều dòng giữ chiều cao tự nhiên, chỉ thu padding cho cân với ô một dòng
          paddingTop: INPUT_PADDING_Y,
          paddingBottom: INPUT_PADDING_Y,
        },
        root: {
          '&:not(.MuiInputBase-multiline)': { minHeight: FIELD_HEIGHT },
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: alpha(theme.palette.grey[500], 0.2),
          },
          '&.Mui-focused': {
            '& .MuiOutlinedInput-notchedOutline': {
              borderWidth: 1,
            },
          },
          '&.Mui-disabled': {
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: theme.palette.action.disabledBackground,
            },
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        size: 'small',
      },
    },
    MuiFormControl: {
      defaultProps: {
        size: 'small',
      },
    },
    MuiSelect: {
      styleOverrides: {
        select: {
          paddingTop: INPUT_PADDING_Y,
          paddingBottom: INPUT_PADDING_Y,
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        // Nhãn nổi khi ô trống: căn giữa theo chiều cao 32px (nhãn thu nhỏ khi có giá trị giữ nguyên)
        outlined: {
          '&:not(.MuiInputLabel-shrink)': {
            transform: 'translate(14px, 5px) scale(1)',
          },
        },
      },
    },
    MuiAutocomplete: {
      defaultProps: {
        size: 'small',
      },
      styleOverrides: {
        inputRoot: {
          '&.MuiOutlinedInput-root': {
            paddingTop: 2,
            paddingBottom: 2,
            '& .MuiAutocomplete-input': {
              paddingTop: '2.5px',
              paddingBottom: '2.5px',
            },
          },
        },
        tag: {
          // Tag nhỏ lại để ô có ít tag vẫn cao 32px
          height: 22,
          marginTop: 2,
          marginBottom: 2,
        },
      },
    },
  };
}
