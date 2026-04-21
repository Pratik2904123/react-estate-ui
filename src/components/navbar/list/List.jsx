import "./list.scss"
import Card from "../card/Card.jsx"
import { listData } from "../../../routes/lib/dummydata.js"

function List() {
    return (
        <div className='list'>
            {listData.map(item => (
                <Card key={item.id} item={item} />
            ))}
        </div>
    )
}

export default List;