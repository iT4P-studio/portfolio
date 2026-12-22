// New photos stay visible under "Other" until assigned a genre.
const filesByGenre = {
  sports: [
    "1BDFE6AA-5262-4525-B2F7-D573C21D218A.jpeg",
    "other-0002.jpg",
    "photo1.jpg",
  ],
  cars: [
    "20260113_TOS走-15.jpg",
    "88F1401E-289C-427A-88DC-24E332FAEFB7.JPG",
    "F1_0107.jpg",
    "F1_0526.jpg",
    "Z91_0127.jpg",
    "Z91_0165.jpg",
    "Z91_0206.jpg",
    "Z91_0211.jpg",
    "Z91_0353.jpg",
    "Z91_7771.jpg",
    "Z91_8040-2.jpg",
    "Z91_8513.jpg",
    "Z91_8531.jpg",
    "ZN8_0002.jpg",
    "ms-0001.jpg",
  ],
  stage: [
    "A9ED6011-4F30-4B23-9E44-064C60733821.JPG",
    "UK即納_00071.jpg",
    "UK即納_00072.jpg",
    "UK即納_00076.jpg",
    "UK即納_00077.jpg",
    "UK即納_00078.jpg",
    "UK即納_00090.jpg",
    "UK即納_00092.jpg",
    "UK即納_00097.jpg",
    "UK即納_00106.jpg",
    "UK即納_00118.jpg",
    "Z91_0184.jpg",
    "Z91_0805.jpg",
    "Z91_2588.jpg",
    "eg.jpg",
    "gallery0004.jpg",
    "it4p-studio-587.jpg",
    "it4p-studio-596.jpg",
    "全体集合_トリミング済み.jpg",
  ],
  aviation: ["photo2.jpg", "photo3.png"],
  product: ["Z81_0004.JPG", "Z81_0006.JPG", "Z81_0009.JPG"],
};

const genreByFile = new Map(
  Object.entries(filesByGenre).flatMap(([genre, files]) => files.map((file) => [file, genre]))
);

export function getPhotoGenre(file) {
  return genreByFile.get(file.normalize("NFC")) ?? "other";
}
