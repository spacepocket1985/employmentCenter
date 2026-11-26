import React, { useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import {
  TrustBoxDrawer,
  TrustBoxFab,
  TrustBoxForm,
  TrustBoxSuccess,
} from '@components/trustBox';

const theme = createTheme({
  palette: {
    primary: {
      main: '#103896',
    },
    success: {
      main: '#198754',
    },
  },
});

export const TrustBox: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const handleOpen = () => {
    setIsSuccess(false);
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => setIsSuccess(false), 300);
  };

  const handleSuccess = () => {
    setIsSuccess(true);
  };

  const handleHide = () => {
    setIsHidden(true);
  };

  // Если виджет скрыт — не рендерим ничего
  if (isHidden) {
    return null;
  }

  return (
    <ThemeProvider theme={theme}>
      <TrustBoxFab onClick={handleOpen} onHide={handleHide} />
      <TrustBoxDrawer open={isOpen} onClose={handleClose}>
        {isSuccess ? (
          <TrustBoxSuccess onClose={handleClose} />
        ) : (
          <TrustBoxForm onSuccess={handleSuccess} />
        )}
      </TrustBoxDrawer>
    </ThemeProvider>
  );
};
