export default getUrlBackend = () => (
    process.env.BACKEND || 'localhost:3000'
)