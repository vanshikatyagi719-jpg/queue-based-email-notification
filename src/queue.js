import { Queue , QueueEvents } from "bullmq";

export const connection = {
  host :'localhost',
  port:'6379'
}

//Creating email queue
export const emailQueue = new Queue('emails' , {connection});

//Monitor queue events

export const emailQueueEvents = new QueueEvents('emails' , {connection});

emailQueueEvents.on('completed' , ({jobId}) => {
  console.log(`Job ${jobId} completed`);
})

emailQueueEvents.on('failed', ({jobId , failedReason}) => {
  console.log(`Job ${jobId} failed: ${failedReason}`);
});