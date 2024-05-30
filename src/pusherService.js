import Pusher from 'pusher-js';

const pusher = new Pusher('f71b18136eafbfc2a430', {
  cluster: 'ap1',
  encrypted: true,
});

export default pusher;
