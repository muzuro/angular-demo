export interface Email {
  type: 'email';
  email: string;
  subject: string;
  body: string;
  id: string;
}

export interface SMS {
  type: 'sms';
  phoneNumber: number;
  message: string;
  id: number;
}

export interface Loggable {
  timestamp: Date;
}

type Notification = Email | SMS;
type LoggableNotification = Notification & Loggable;

function sendNotification(notification: LoggableNotification) {
  console.log(typeof notification.id);
  if (notification.type === 'email') {
    console.log(notification.email)
  } else {
    console.log(notification.message)
  }
}

const m1: LoggableNotification = {
  id: '1',
  timestamp: new Date(),
  body: 'Hello my friend',
  email: 'some@mail.com',
  subject: 'Greetings',
  type: 'email'
}

const sms1: LoggableNotification = {
  timestamp: new Date(),
  id: 0,
  message: 'hello',
  phoneNumber: 0,
  type: 'sms'
}
sendNotification(sms1)
