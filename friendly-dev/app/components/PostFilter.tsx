
type PostFilterProps = {
    searchQuery: string;
    onSearchChange: (value: string) => void
}

const PostFilter = ({searchQuery, onSearchChange}: PostFilterProps)=>{
    return <>
        <div className="mb06">
            <input type="text"
            value={searchQuery}
            onChange={(e)=> onSearchChange(e.target.value)}
            placeholder="Search Posts..."
            className="
                w-full px-4 py-2 rounded-lg bg0gray-800
                text-white border border-gray-700 focus:outline-onoe 
                focus:ring-2 focus:ring-blue-500
            "
            />           
        </div>
    </>
}

export default PostFilter