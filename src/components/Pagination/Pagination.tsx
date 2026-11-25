import styles from "./Pagination.module.scss"

const list = [
    {num: "‹", active: false},
    {num: "1", active: true},
    {num: "2", active: false},
    {num: "3", active: false},
    {num: "›", active: false},
    
]

export default function Pagination(){
    return(
        <div className={styles.pagination}>
            <span className="">Exibindo 8 de 24 produtos</span>
            <ul>

                {list.map( (li)=> (
                    <li key={li.num} className={`${styles.li}  ${li.active ? styles.active : "" }`} >
                        {li.num}
                    </li>
                ) )}

            </ul>
        </div>
    )
}