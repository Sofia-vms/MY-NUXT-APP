export default defineEventHandler ((event) => {
    const id = getRouterParam(event, 'id')

    //logique métier
    return { id: 1}
})