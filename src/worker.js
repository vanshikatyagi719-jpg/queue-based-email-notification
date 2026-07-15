import { Worker} from "bullmq";
import { connection } from "./queue.js";

async function sendEmail({name , email}) {
  console.log(`Sending welcome email to ${name} at ${email}`);

  await new Promise(resolve => setTimeout(resolve , 1000));

  if(Math.random() < 0.3){
    throw new Error('Email service temporarily unavailable');
  }

  console.log(`Email sent to ${email}`);
  return {sentAt : new Date().toISOString()};
}

const worker = new Worker('emails', async(job)=>{
  console.log(`Processing job ${job.id}: ${job.name}`);
  console.log(`Attempt ${job.attemptsMade + 1} of ${job.opts.attempts}`);

  if(job.name === 'welcome-email'){
    return await sendEmail(job.data);
  }

  throw new Error(`Unknown job type: ${job.name}`);
},
{
  connection,
  concurrency : 5,
});

worker.on('completed' , (job , result) => {
  console.log(`Job ${job.id} done:` , result);
});

worker.on('failed' , (job , err) => {
  console.log(`Job ${job.id} failed (attempt ${job.attemptsMade}): , ${err.message}`);
});

worker.on('error' , err => {
  console.log(`worker error :` , err);
});

console.log('Worker started, waiting for jobs.....');