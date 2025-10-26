
type PaginationProps = {
    totalPages: number,
    currentPage: number,
    onPageChage: (page: number) => void
}

const Pagination: React.FC<PaginationProps> = ({totalPages, currentPage, onPageChage})=> {
    
    if (totalPages <= 1) return null;

    return <div className="flex justify-center gap-2 mt-8">
            {Array.from({length: totalPages}, (_, idx)=> (
                <button 
                className={`px-3 py-1 cursor-pointer rounded ${currentPage === idx + 1 ? 'bg-blue-600 text-white ': 'bg-blue-700 text-gray-200 '}`} 
                key={idx + 1}
                onClick={()=> onPageChage(idx + 1)}
                >{idx + 1}</button>
            ))}
        </div>
}

export default Pagination