    const  player = {
        name: "Đỗ Xuân Tân",
        position: "Tiền đạo",
        age: "18",
        goals: 30,
        assists: 15,
    }

function getShowPlayerInfo() {
    console.log("Tên:", player.name);
    console.log("Vị trí:", player.position);
    console.log("Tuổi:", player.age);
    console.log("Bàn thắng mùa này:", player.goals);
    console.log("Kiến tạo mùa này:", player.assists);
    console.log("Tổng đóng góp:", player.goals + player.assists);
}
getShowPlayerInfo(player)
