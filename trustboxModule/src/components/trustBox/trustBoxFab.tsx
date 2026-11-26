import React from 'react';
import Fab from '@mui/material/Fab';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';

/**
 * Пропсы для кнопки "Ящик доверия".
 */
type TTrustBoxFabProps = {
  /** Обработчик клика по кнопке (открытие формы) */
  onClick: () => void;
  /** Обработчик скрытия виджета (крестик) */
  onHide: () => void;
};

/**
 * Плавающая кнопка (FAB) с иконкой и текстом.
 * По умолчанию позиционируется в правом нижнем углу.
 */
export const TrustBoxFab: React.FC<TTrustBoxFabProps> = ({
  onClick,
  onHide,
}) => {
  const theme = useTheme();

  const handleHideClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // чтобы клик по крестику не открывал форму
    onHide();
  };

  return (
    <Fab
      variant="extended"
      color="primary"
      aria-label="Открыть ящик доверия"
      onClick={onClick}
      sx={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 9999,
        textTransform: 'none',
        backgroundColor: theme.palette.primary.main,
        '&:hover': {
          backgroundColor: theme.palette.primary.dark,
        },
      }}
    >
      <MailOutlineIcon sx={{ mr: 1 }} />
      <Typography variant="button" sx={{ fontWeight: 'bold' }}>
        Ящик доверия
      </Typography>

      {/* Кнопка скрытия (крестик) */}
      <Box
        component="span"
        onClick={handleHideClick}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          ml: 1.5,
          width: 24,
          height: 24,
          borderRadius: '50%',
          cursor: 'pointer',
          transition: 'background-color 0.2s',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.25)',
          },
        }}
        aria-label="Скрыть ящик доверия"
      >
        <CloseIcon sx={{ fontSize: 16 }} />
      </Box>
    </Fab>
  );
};
