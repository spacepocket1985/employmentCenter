// src/components/TrustBox/TrustBoxForm.tsx

import React, { useState, useRef } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

import {
  TRUSTBOX_CATEGORIES,
  TRUSTBOX_MAX_FILE_MB,
  TRUSTBOX_ALLOWED_EXTENSIONS,
} from '@const/trustbox';
import {
  TTrustboxCategory,
  TTrustboxSuccessResponse,
  TTrustboxErrorResponse,
} from 'src/types/types';
import { trustBoxEndpoint } from '@api/endPoints';
import { BaseUrl } from '@api/baseUrl';

/**
 * Пропсы для формы.
 */
type TTrustBoxFormProps = {
  /** Колбэк, вызываемый при успешной отправке */
  onSuccess: () => void;
};

/**
 * Форма отправки анонимного обращения.
 */
export const TrustBoxForm: React.FC<TTrustBoxFormProps> = ({ onSuccess }) => {
  // === Состояния полей ===
  const [category, setCategory] = useState<TTrustboxCategory | ''>('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [file, setFile] = useState<File | null>(null);

  // === Антиспам ===
  const [honeypot, setHoneypot] = useState('');
  const mountedAtRef = useRef<number>(Date.now());

  // === Состояния отправки ===
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  // Ref для скрытого input[type="file"]
  const fileInputRef = useRef<HTMLInputElement>(null);

  /**
   * Обработчик выбора файла.
   */
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    const maxSize = TRUSTBOX_MAX_FILE_MB * 1024 * 1024;
    if (selectedFile.size > maxSize) {
      setErrorText(
        `Размер файла не должен превышать ${TRUSTBOX_MAX_FILE_MB} МБ.`
      );
      e.target.value = '';
      return;
    }

    setFile(selectedFile);
    setErrorText(null);
  };

  /**
   * Обработчик отправки формы.
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText(null);

    // Валидация
    if (!category) {
      setErrorText('Пожалуйста, выберите категорию обращения.');
      return;
    }
    if (!subject.trim()) {
      setErrorText('Пожалуйста, укажите тему обращения.');
      return;
    }
    if (!message.trim()) {
      setErrorText('Пожалуйста, введите текст сообщения.');
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('category', category);
      formData.append('subject', subject.trim());
      formData.append('message', message.trim());
      if (contactEmail.trim()) {
        formData.append('contactEmail', contactEmail.trim());
      }
      if (file) {
        formData.append('attachment', file);
      }

      // === Антиспам-поля ===
      formData.append('website', honeypot);
      formData.append('mountedAt', mountedAtRef.current.toString());

      const response = await fetch(`${BaseUrl}/${trustBoxEndpoint}`, {
        method: 'POST',
        body: formData,
      });

      const data = (await response.json()) as
        | TTrustboxSuccessResponse
        | TTrustboxErrorResponse;

      if (!response.ok || !data.ok) {
        const errorData = data as TTrustboxErrorResponse;
        throw new Error(errorData.error || 'Произошла ошибка при отправке.');
      }

      mountedAtRef.current = Date.now();
      onSuccess();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorText(err.message);
      } else {
        setErrorText('Неизвестная ошибка при отправке.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      noValidate
      sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
    >
      {/* Honeypot: скрытое поле-ловушка для ботов */}
      <Box
        sx={{
          position: 'absolute',
          left: '-9999px',
          width: '1px',
          height: '1px',
          overflow: 'hidden',
          opacity: 0,
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      >
        <TextField
          name="website"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </Box>

      {/* Блок ошибок */}
      {errorText && (
        <Alert severity="error" onClose={() => setErrorText(null)}>
          {errorText}
        </Alert>
      )}

      {/* Категория */}
      <TextField
        select
        label="Тема обращения"
        value={category}
        onChange={(e) => setCategory(e.target.value as TTrustboxCategory)}
        required
        fullWidth
        size="small"
        disabled={isSubmitting}
      >
        {TRUSTBOX_CATEGORIES.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>

      {/* Краткая тема */}
      <TextField
        label="Краткая тема"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        required
        fullWidth
        size="small"
        inputProps={{ maxLength: 120 }}
        disabled={isSubmitting}
        placeholder="О чем ваше сообщение?"
      />

      {/* Сообщение */}
      <TextField
        label="Сообщение"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
        fullWidth
        multiline
        minRows={4}
        size="small"
        disabled={isSubmitting}
        placeholder="Опишите ситуацию подробно..."
      />

      {/* Email (необязательно) */}
      <TextField
        label="Email для связи (необязательно)"
        type="email"
        value={contactEmail}
        onChange={(e) => setContactEmail(e.target.value)}
        fullWidth
        size="small"
        disabled={isSubmitting}
        helperText="Оставьте пустым для полной анонимности"
      />

      {/* Файл */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <input
          type="file"
          hidden
          ref={fileInputRef}
          accept={TRUSTBOX_ALLOWED_EXTENSIONS}
          onChange={handleFileChange}
        />
        <Button
          variant="outlined"
          startIcon={<AttachFileIcon />}
          onClick={() => fileInputRef.current?.click()}
          disabled={isSubmitting}
        >
          Прикрепить файл
        </Button>
        {file && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              bgcolor: 'grey.100',
              px: 1,
              py: 0.5,
              borderRadius: 1,
            }}
          >
            <Typography
              variant="caption"
              sx={{
                maxWidth: 150,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {file.name}
            </Typography>
            <IconButton
              size="small"
              onClick={() => setFile(null)}
              disabled={isSubmitting}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        )}
      </Box>
      <Typography variant="caption" color="text.secondary">
        До {TRUSTBOX_MAX_FILE_MB} МБ. Документы, фото, архивы.
      </Typography>

      {/* Кнопка отправки */}
      <Button
        type="submit"
        variant="contained"
        fullWidth
        disabled={isSubmitting}
        startIcon={
          isSubmitting ? <CircularProgress size={20} color="inherit" /> : null
        }
        sx={{ mt: 1 }}
      >
        {isSubmitting ? 'Отправка...' : 'Отправить обращение'}
      </Button>
    </Box>
  );
};
