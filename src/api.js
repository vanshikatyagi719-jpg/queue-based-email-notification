import express from 'express';
import {emailQueue} from './queue.js';

const app = express();
app.use(express.json());

app.post('/signup' , async(req , res) => {
   const {name , email} = req.body;

   const job = await emailQueue.add('welcome-email' , {
    name , email},
  {
    attempts: 3,
    backoff:{
      type: 'exponential',
      delay: 1000,
    },
    removeOnComplete:100,
    removeOnFail: 50,
  });
  console.log(`Job ${job.id} added to queue`);
  res.json({message : 'Signup received' , jobId : job.id});
});

app.get('/job/:id' , async(req , res) => {
  const job = await emailQueue.getJob(req.params.id);
  if(!job)return res.status(404).json({error:'Job not found'});

  const state = await job.getState();
  res.json({
    id: job.id,
    name: job.name,
    data: job.data,state,
    attempts: job.attemptsMade,
    createdAt: new Date(job.timestamp).toISOString(),
  });
});

app.listen(3000 , () => console.log('API is running at port 3000'));