import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

/**
 * Пропсы для экрана успеха.
 */
type TTrustBoxSuccessProps = {
  /** Обработчик закрытия окна */
  onClose: () => void;
};

/**
 * Экран, отображаемый после успешной отправки обращения.
 */
export const TrustBoxSuccess: React.FC<TTrustBoxSuccessProps> = ({
  onClose,
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        py: 4,
        gap: 2,
      }}
    >
      <CheckCircleOutlineIcon sx={{ fontSize: 64, color: 'success.main' }} />
      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
        Спасибо!
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Ваше обращение принято. Мы постараемся рассмотреть его в ближайшее
        время.
      </Typography>
      <Button
        variant="contained"
        onClick={onClose}
        sx={{ mt: 2, minWidth: 120 }}
      >
        Закрыть
      </Button>
    </Box>
  );
};
