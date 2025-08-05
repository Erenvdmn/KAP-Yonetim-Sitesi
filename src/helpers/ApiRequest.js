const ApiDomain = `https://fon.example.com/`;

export default async function ApiRequest(endpoint, method, body = null, auth = true) {
  try {
    const headers = {
      "Content-Type": "application/json",
    };

    if (auth) {
      const token = localStorage.getItem("token");
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }
    }

    console.log("İstek atılıyor:", ApiDomain + endpoint);
    console.log("Body:", body);


    const response = await fetch(ApiDomain + endpoint, {
      method,
      headers,
      body,
    });

    return response;
  } catch (error) {
    console.error("Sunucu hatası: ", error);
  }
}
