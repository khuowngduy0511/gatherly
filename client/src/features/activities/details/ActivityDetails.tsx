import { Button, Card, CardActions, CardContent, CardMedia, Typography } from '@mui/material'
import { useActivities } from '../../../lib/hooks/useActivities'
import { Link, useNavigate, useParams } from 'react-router';

const categoryImages: Record<string, string> = {
  'ẩm thực': 'food',
  'văn hóa': 'culture',
  'âm nhạc': 'music',
  'du lịch': 'travel',
  'phim ảnh': 'film',
  drinks: 'drinks',
  food: 'food',
  culture: 'culture',
  music: 'music',
  travel: 'travel',
  film: 'film',
}

export default function ActivityDetails() {
    const navigate = useNavigate();
    const {id} = useParams();
    const {activity, isLoadingActivity} = useActivities(id);

    if (isLoadingActivity) return <div>Loading activity...</div>;

    if (!activity) return <div>Activity not found</div>;

    const categoryKey = activity.category.trim().toLowerCase();
    const categoryImage = categoryImages[categoryKey] ?? 'drinks';
    
    return (
        <Card sx={{ borderRadius: 3 }}>
            <CardMedia
                component='img'
                src={`/images/categoryImages/${categoryImage}.jpg`}
            />
            <CardContent>
                <Typography variant="h5">{activity.title}</Typography>
                <Typography variant="subtitle1" fontWeight='light'>{activity.date}</Typography>
                <Typography variant="body1">{activity.description}</Typography>
            </CardContent>
            <CardActions>
                <Button component={Link} to={`/manage/${activity.id}`} color="primary">Edit</Button>
                <Button onClick={() => navigate('/activities')} color='inherit'>Cancel</Button>
            </CardActions>
        </Card>
    )
}