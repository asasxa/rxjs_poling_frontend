import Widget from './Widget';

const widget = new Widget(
  document.getElementById('root'),
  'https://rxjs-poling-backend.onrender.com/messages/unread'
);

widget.subscribeToUpdate();
