
import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import { useActivities } from "../../../lib/hooks/useActivities";

type Props = {
    activity?: Activity;
    closeForm: () => void;
};

export default function ActivityForm({ closeForm, activity }: Props) {
    const { updateActivity, createActivity } = useActivities();

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const formElement = event.currentTarget;
        const formData = new FormData(formElement);

        const data: Record<string, FormDataEntryValue> = {};

        formData.forEach((value: FormDataEntryValue, key: string) => {
            data[key] = value;
        });

        if (activity) {
            data.id = activity.id;
            await updateActivity.mutateAsync(data as unknown as Activity);
        } else {
            await createActivity.mutateAsync(data as unknown as Activity);
        }

        closeForm();
    };

    return (
        <Paper sx={{ borderRadius: 3, padding: 3 }}>
            <Typography variant="h5" gutterBottom color="primary">
                {activity ? "Edit activity" : "Create activity"}
            </Typography>

            <Box
                component="form"
                onSubmit={handleSubmit}
                display="flex"
                flexDirection="column"
                gap={3}
            >
                <TextField
                    name="title"
                    label="Title"
                    defaultValue={activity?.title || ""}
                    required
                />

                <TextField
                    name="description"
                    label="Description"
                    defaultValue={activity?.description || ""}
                    multiline
                    rows={3}
                />

                <TextField
                    name="category"
                    label="Category"
                    defaultValue={activity?.category || ""}
                    required
                />

                <TextField
                    name="date"
                    label="Date"
                    type="date"
                    defaultValue={
                        activity?.date
                            ? new Date(activity.date).toISOString().split("T")[0]
                            : new Date().toISOString().split("T")[0]
                    }
                    required
                />

                <TextField
                    name="city"
                    label="City"
                    defaultValue={activity?.city || ""}
                    required
                />

                <TextField
                    name="venue"
                    label="Venue"
                    defaultValue={activity?.venue || ""}
                    required
                />

                <Box display="flex" justifyContent="end" gap={3}>
                    <Button onClick={closeForm} color="inherit">
                        Cancel
                    </Button>

                    <Button
                        type="submit"
                        color="success"
                        variant="contained"
                        loading={updateActivity.isPending || createActivity.isPending}
                    >
                        Submit
                    </Button>
                </Box>
            </Box>
        </Paper>
    );
}
