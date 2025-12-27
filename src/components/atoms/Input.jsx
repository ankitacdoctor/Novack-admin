import React from 'react';
import { TextField } from '@mui/material';

const Input = ({ label, type = 'text', fullWidth = true, ...props }) => {
  return (
    <TextField
      label={label}
      type={type}
      fullWidth={fullWidth}
      variant="outlined"
      {...props}
    />
  );
};

export default Input;