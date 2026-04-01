export default function HelloWorld(){
    const propUserCard = {
        nama : "Son Goku",
        nim : "20202020",
        tanggal : "2002/08/08"
    }
    return (
        <div>
            <img src="img/gbr.png" width="100%" />
            <h1>Hello World</h1>
            <p>Selamat Belajar ReactJs</p>
            <GreetingBinjai/>
            <QuoteText/>
            <UserCard{...propUserCard}/>
            <UserCard
                nama = "Novri"
                nim = "2455301149"
                tanggal = {new Date().toLocaleDateString()}/>
        </div>
    )
}

function GreetingBinjai(){
    return(
        <small>Salam dari Binjai</small>
    )
}

function QuoteText() {
    const text = "Mulutmu Harimaumu";
    const text2 = "Aku ingin jadi macan";
    return (
        <div>
            <hr/>
            <p>{text.toLowerCase()}</p>
            <p>{text2.toUpperCase()}</p>
        </div>
    )
}

function UserCard(propUserCard){
     return (
        <div>
            <hr/>
            <p>Nama: {propUserCard.nama}</p>
            <p>NIM: {propUserCard.nim}</p>
            <p>Tanggal: {propUserCard.tanggal}</p>
        </div>
    )
}