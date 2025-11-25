import BookList3 from "./BookList3";

export const Book3 = (props) => {
    var{title,author,gnore,children} = props
    return(
        <div>
            <h3>{title}</h3>
            <h3>{author}</h3>
        </div>
    );
};
export default BookList3;