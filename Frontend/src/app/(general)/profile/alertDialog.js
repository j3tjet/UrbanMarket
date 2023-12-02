import { Button, Dialog, DialogActions, DialogTitle, DialogContent, DialogContentText } from "@mui/material";

export default function AlertDialogDelete({handleClose, handleBack, text, openDialog}) {
    return (
        <>
            <Dialog
                open={openDialog}
                onClose={handleClose}
            >
                <DialogTitle id="alert-dialog-title">
                    Eliminar cuenta
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                    {text}
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Sí</Button>
                    <Button onClick={handleBack}>No</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
