import ShortenedItem from "./ShortenedItem";

const ShortUrlList = ({ data }) => {
  return (
    <div>
      {data?.map((item) => (
        <ShortenedItem key={item.id} {...item} />
      ))}
    </div>
  )
}

export default ShortUrlList