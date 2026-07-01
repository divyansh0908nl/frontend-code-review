'use client';

export interface IComment {
  author: string;
  html: string;
}

export interface IUserCommentFeedProps {
  comments: IComment[];
}

export function UserCommentFeed({ comments }: IUserCommentFeedProps) {
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {comments.map((comment) => (
        <li
          key={comment.author}
          style={{ borderBottom: '1px solid #eee', marginBottom: 8, paddingBottom: 8 }}
        >
          <strong>{comment.author}</strong>
          <div dangerouslySetInnerHTML={{ __html: comment.html }} />
        </li>
      ))}
    </ul>
  );
}
