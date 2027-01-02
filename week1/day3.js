// const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
// const func = async () => {
// 	await sleep(1500);
// 	console.log("in ra sau 1.5 giay");
// }

// func();
// console.log("1");

// const fetchUser = async (id) => {
//   try {
//     const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
//     if (!res.ok) {
//       throw new Error(`Lỗi HTTP: ${res.status}`);
//     }
//     const data = await res.json();
//     console.log({
//       name: data.name,
//       email: data.email,
//       city: data.address.city,
//     });
//   } catch (err) {
//     console.error("Không lấy được dữ liệu:", err.message);
//   }
// };

// fetchUser(1);   // Thành công -> in ra thông tin Leanne Graham
// fetchUser(999); // Thất bại -> in ra: Không lấy được dữ liệu: Lỗi HTTP: 404

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const ham = async () => {
    console.log("Bat dau");
    await sleep(1500);
    console.log("sau 1.5 s");
}

ham();
const fetchUser = async (id) => {
    try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!res.ok) {
            throw new Error("Loi");
        }
        const data = res.json();
        console.log({
            name: data.name,
            email: data.email,
            city: data.address.city,
        })
    } catch (err) {
        console.error("Khong lay duoc");
    }
}

const getUserPostTitles = async (userId) => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!res.ok) {
      throw new Error(`Lỗi HTTP: ${res.status}`);
    }

    const posts = await res.json();
    const postTitles = posts
      .filter((p) => p.userId === userId)
      .map((p) => p.title);

    console.log(`Tổng số bài: ${postTitles.length}`);
    console.log("3 tiêu đề đầu:", postTitles.slice(0, 3));
  } catch (err) {
    console.error("Không lấy được dữ liệu:", err.message);
  }
};

getUserPostTitles(1);

const loadDashboard = async (userId) => {
  try {
    const [userRes, todosRes] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${userId}`),
      fetch(`https://jsonplaceholder.typicode.com/todos?userId=${userId}`),
    ]);

    if (!userRes.ok) {
      throw new Error(`Lỗi HTTP user: ${userRes.status}`);
    }
    if (!todosRes.ok) {
      throw new Error(`Lỗi HTTP todos: ${todosRes.status}`);
    }

    const [userData, todosData] = await Promise.all([
      userRes.json(),
      todosRes.json(),
    ]);

    const chuaHoanThanh = todosData.filter((t) => !t.completed);
    console.log(`User: ${userData.name}`);
    console.log(`Số todo chưa hoàn thành: ${chuaHoanThanh.length}`);
  } catch (err) {
    console.error("Không lấy được dữ liệu:", err.message);
  }
};

loadDashboard(1);