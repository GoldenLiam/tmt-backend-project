import { OnModuleInit } from '@nestjs/common';
import {
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  // cors: {
  //   origin: ['http://localhost:5173']
  // }
})
export class MyGateway implements OnModuleInit {
  @WebSocketServer()
  server: Server;

  onModuleInit() {
    this.server.on('connection', (socket) => {
      console.log(socket.id);
      console.log('Connected');
    });
  }

  @SubscribeMessage('test_chat')
  handleMessage(@MessageBody() body: any): void {
    this.server.emit('onMessage', {
      msg: 'New Message',
      content: body,
    });
  }
}
