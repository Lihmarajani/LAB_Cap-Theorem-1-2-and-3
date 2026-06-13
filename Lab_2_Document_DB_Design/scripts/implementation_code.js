// Posts Collection
const post = {
  "_id": "post_1",
  "title": "Understanding Document Databases",
  "content": "MongoDB stores data in flexible, JSON-like documents...",
  "author": { "author_id": "a_1", "name": "Jane Doe" },
  "tags": ["mongodb", "nosql", "schema"],
  "comments": [
    {
      "comment_id": "c_1",
      "user": "Bob",
      "text": "Great explanation!",
      "replies": [
        { "comment_id": "c_2", "user": "Alice", "text": "I totally agree." }
      ]
    }
  ]
}