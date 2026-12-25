import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, MenuItem } from "@mui/material";

// fields: [{ name, label, type?, options?, rows? }]
const EditDialog = ({ title, fields, values, onClose, onSave }) => {
  const [form, setForm] = useState({});
  useEffect(() => setForm(values || {}), [values]);

  return (
    <Dialog open={!!values} onClose={onClose} fullWidth>
      <form onSubmit={(e) => { e.preventDefault(); onSave(form); }}>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          {fields.map(({ name, label, type, options, rows }) => (
            <TextField key={name} fullWidth required margin="dense" label={label} type={type}
              select={!!options} multiline={!!rows} minRows={rows} InputLabelProps={{ shrink: true }}
              value={form[name] ?? ""} onChange={(e) => setForm({ ...form, [name]: e.target.value })}>
              {options?.map((o) => <MenuItem key={o} value={o}>{o}</MenuItem>)}
            </TextField>
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">Save</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

EditDialog.propTypes = {
  title: PropTypes.string.isRequired,
  fields: PropTypes.array.isRequired,
  values: PropTypes.object,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
};

export default EditDialog;
