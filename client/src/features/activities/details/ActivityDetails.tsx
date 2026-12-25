import { Button, Card, CardActions, CardContent, CardMedia, Typography } from "@mui/material";

const categoryImages: Record<string, string> = {
    "ẩm thực": "food",
    "văn hóa": "culture",
    "âm nhạc": "music",
    "du lịch": "travel",
    "phim ảnh": "film",
    drinks: "drinks",
    food: "food",
    culture: "culture",
    music: "music",
    travel: "travel",
    film: "film",
};

type Props = {
    activity: Activity;
    cancelSelect: () => void
    openForm: (id: string) => void
}

export default function ActivityDetails({ activity, cancelSelect, openForm }: Props) {
    const imageName = categoryImages[activity.category.toLowerCase()];
    const imageSrc = imageName
        ? `/images/categoryImages/${imageName}.jpg`
        : "/images/placeholder.png";

    return (
        <Card sx={{ borderRadius: 3 }}>
            <CardMedia
                component='img'
                image={imageSrc}
                alt={activity.title}
                sx={{ height: 220, objectFit: 'cover' }}
            />
            <CardContent>
                <Typography variant="h5">{activity.title}</Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 'light' }}>{activity.date}</Typography>
                <Typography variant="body1">{activity.description}</Typography>
            </CardContent>
            <CardActions>
                <Button onClick={() => openForm(activity.id)}  color="primary">Edit</Button>
                <Button onClick={cancelSelect} color='inherit'>Cancel</Button>
            </CardActions>
        </Card>
    )
}