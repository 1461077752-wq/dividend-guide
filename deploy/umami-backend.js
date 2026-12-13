import { onRequest } from '../functions/analytics/[[path]].js';

export default {
  fetch(request, env) {
    return onRequest({ request, env });
  },
};
