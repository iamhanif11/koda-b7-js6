const data = {
    id : 1,
    meta : {
        author: 'Jane',
        tags : ['js', 'es6']
    }

}

const {id, meta} = data
const {author, tags} = meta
const [js] = tags

console.log(id)
console.log(author)
console.log(js)