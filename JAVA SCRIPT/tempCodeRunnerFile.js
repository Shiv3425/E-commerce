function fetchUserData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({ name: "shiv", url: "https://IamIronMan.com" });
        }, 3000);
    });
}
function fetchcommentData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({ name: "harit", url: "https://IamHulk.com" });
        }, 2000);
    });
}

async function getUserData() {
    try {
       console.log("Fetching Data......");
       const[postData,commentData] = await Promise.all([fetchUserData(),fetchcommentData()]);
   
       console.log(commentData);
          console.log(postData);
       console.log("fetched completed")
    } catch (error) {
        console.error("Error:", error);
    }
}

getUserData();
