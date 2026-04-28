// import { Link } from "react-router";
// import { PenSquareIcon, Trash2Icon } from "lucide-react";
// import { formatDate } from "../lib/Utils";

// export default function NoteCard({ Note }) {
//   return (
//     <>
//       <link
//         to={`/notes/${Note.id}`}
//         className="card bg-base-100 hover:shadow:lg transition-all duration-200 border-t-4
//     border-solid border-[#00ff9d]"
//       >
//         <div className="card-body">
//           <h3 className="card-title text-base-content">{Note.title}</h3>

//           <p className="text-base-content/70 line-clamp-3">{Note.content}</p>

//           <div className="card-actions justify-between items-center mt-4">
//             <span className="text-sm text-base-content/60">
//               {formatDate(new Date(Note.createdAt))}
//             </span>

//             <div className="flex items-center gap-1">
//               <button className="btn btn-ghost btn-xs text-error">
//                 <Trash2Icon className="size-4" />
//               </button>
//             </div>
//           </div>
//         </div>
//         {Note.title}
//       </link>
//     </>
//   );
// }

import { Link } from "react-router";
import { PenSquareIcon, Trash2Icon } from "lucide-react";
import { formatDate } from "../lib/Utils";

export default function NoteCard({ Note }) {
  // Guard clause to prevent errors if Note is undefined
  if (!Note) return null;

  return (
    <>
      <Link
        to={`/notes/${Note.id}`}
        className="card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 border-solid border-[#00ff9d]"
      >
        <div className="card-body">
          <h3 className="card-title text-base-content">{Note.title}</h3>
          <p className="text-base-content/70 line-clamp-3">{Note.content}</p>
          <div className="card-actions justify-between items-center mt-4">
            <span className="text-sm text-base-content/60">
              {formatDate(new Date(Note.createdAt))}
            </span>
            <div className="flex items-center gap-1">
              <Link
                to={`/note/${Note._id}/edit`}
                className="btn btn-ghost btn-xs text-info"
                onClick={(e) => e.stopPropagation()}
              >
                <PenSquareIcon className="size-4" />
              </Link>
              <button className="btn btn-ghost btn-xs text-error">
                <Trash2Icon className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </Link>
    </>
  );
}
