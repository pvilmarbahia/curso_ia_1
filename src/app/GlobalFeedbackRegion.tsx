import { Snackbar } from '@mui/material';

export function GlobalFeedbackRegion() {
  return (
    <Snackbar
      open={false}
      message=""
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    />
  );
}
