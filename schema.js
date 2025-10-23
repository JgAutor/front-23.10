const { buildSchema } = require('graphql');
const { events } = require('./data');

const schema = buildSchema(`
  type Event {
    id: ID!
    name: String!
    date: String!
    location: String
  }

  type Query {
    event(id: ID!): Event
    events: [Event]
  }
`);

const root = {
  event: ({ id }) => events.find(e => e.id == id),
  events: () => events
};

module.exports = schema;
module.exports.root = root;
