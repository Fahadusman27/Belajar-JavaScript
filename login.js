const akun = [{
    username: "fahad",
    password: "fahad12"
},{
    username: "aldi",
    password: "aldi20"
}];

const login = (username, password) => {
    return new Promise ((resolve, reject) => {
        const orang = akun.find(
            ak => ak.username === username && ak.password === password
        );

        if (orang) {
            resolve("berhasil login")
        } else {
            reject(Error("akun tidak ada"))
        };
    })
}

login("aldi", "aldi2").then (
    result => console.log(result)
).catch ( Error => console.log(Error))