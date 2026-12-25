import { Button, Card, CardActions, CardContent, CardMedia, Typography } from '@mui/material'
import { useActivities } from '../../../lib/hooks/useActivities'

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

type Props = {
  selectedActivity: Activity
  cancelSelect: () => void
  openForm: (id: string) => void
}

export default function ActivityDetails({ selectedActivity, cancelSelect, openForm }: Props) {
  const { activities } = useActivities()
  const activity = activities?.find(item => item.id === selectedActivity.id)

  if (!activity) return <Typography>Loading...</Typography>

  const imageName = categoryImages[activity.category?.trim().toLowerCase()]
  const imageSrc = imageName
    ? `/images/categoryImages/${imageName}.jpg`
    : '/images/placeholder.png'

  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardMedia
        component="img"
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
        <Button onClick={() => openForm(activity.id)} color="primary">Edit</Button>
        <Button onClick={cancelSelect} color="inherit">Cancel</Button>
      </CardActions>
    </Card>
  )
}
