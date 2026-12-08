import { createClient } from "redis"

const client = createClient({
    url: 'redis://localhost:6379',
});

async function redisConnect(): Promise<boolean> {
    try {
        await client.connect();
        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
}

export { client };
export default redisConnect;