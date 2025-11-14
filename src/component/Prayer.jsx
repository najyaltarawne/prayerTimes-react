
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Unknown from "./Unknown.jpeg";
import A from "./A.jpeg";
import B from "./B.jpeg";
import C from "./C.jpeg";
import D from "./D.jpeg";

export default function ImgMediaCard({name, time, image}) {
  return (
    <Card style={{background:"white"}} sx={{ width:"100",  objectFit: "cover"} }>
      <CardMedia
        component="img"
        image={image}
        alt="prayer"
        height="120"
        
      />
      <CardContent>
        <h1 style={{fontSize:"19px"}} variant="h5" component="div" >
          {name}
        </h1>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         {time}
        </Typography>
      </CardContent>
    </Card>
  );
}