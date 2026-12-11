interface Input {}
interface Output {
  /** Title of the retrieved post. */
  title: string;
}

export default async function main(input: Input): Promise<Output> {
  const response = await make.endpoints.http.v4.makeRequest({
    input: { url: 'https://jsonplaceholder.typicode.com/posts/1', method: 'GET' },
    connection: 'publicApi'
  });
  if (response.statusCode !== 200) {
    throw new Error('Expected HTTP 200');
  }
  const data = response.data;
  if (data === null) {
    throw new Error('Expected a JSON object');
  }
  if (typeof data !== 'object') {
    throw new Error('Expected a JSON object');
  }
  const isArray = Array.isArray(data);
  if (isArray) {
    throw new Error('Expected a JSON object');
  }
  const post = data as { title?: unknown };
  if (typeof post.title !== 'string') {
    throw new Error('Expected a string title');
  }
  return { title: post.title };
}
