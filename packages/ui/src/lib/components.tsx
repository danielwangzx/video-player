import type {
  Assignment,
  ClassSession,
  Course,
  Lesson,
  LessonComment,
} from '@immigrant-classroom/domain-model';
import { cn, formatDateRange, formatDuration, toDisplayDate } from '@immigrant-classroom/utils';
import * as React from 'react';

type DivProps = React.HTMLAttributes<HTMLDivElement>;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

const buttonVariants = {
  primary: 'bg-brand text-white shadow-card hover:bg-blue-600',
  secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200',
  ghost: 'bg-transparent text-slate-600 hover:bg-slate-100',
};

const buttonSizes = {
  sm: 'text-sm px-3 py-1.5',
  md: 'text-sm px-4 py-2',
  lg: 'text-base px-6 py-3',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
        buttonVariants[variant],
        buttonSizes[size],
        className,
      )}
      {...props}
    />
  ),
);
Button.displayName = 'Button';

export const Card = React.forwardRef<HTMLDivElement, DivProps>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('glass-card border border-slate-100 shadow-card', className)} {...props} />
));
Card.displayName = 'Card';

export const CardHeader = ({ className, ...props }: DivProps) => (
  <div className={cn('px-6 pt-6', className)} {...props} />
);

export const CardContent = ({ className, ...props }: DivProps) => (
  <div className={cn('px-6 pb-6', className)} {...props} />
);

export const CardFooter = ({ className, ...props }: DivProps) => (
  <div className={cn('px-6 pb-6', className)} {...props} />
);

export const Badge = ({ className, children }: React.HTMLAttributes<HTMLSpanElement>) => (
  <span
    className={cn(
      'inline-flex items-center rounded-full border border-slate-200 px-3 py-1 text-xs font-medium uppercase tracking-wide text-slate-600',
      className,
    )}
  >
    {children}
  </span>
);

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  fallback: string;
}

export const Avatar = ({ src, fallback, className, ...props }: AvatarProps) => (
  <div
    className={cn(
      'flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-slate-200 text-sm font-semibold uppercase text-slate-600',
      className,
    )}
    {...props}
  >
    {src ? <img src={src} alt={fallback} className="h-full w-full object-cover" /> : fallback.slice(0, 2)}
  </div>
);

export const SectionHeading = ({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) => (
  <div className="flex flex-wrap items-end justify-between gap-3">
    <div>
      <p className="text-xs uppercase tracking-wide text-slate-400">Section</p>
      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
    </div>
    {action}
  </div>
);

export interface CourseCardProps {
  course: Course;
  onSelect?: (courseId: string) => void;
  footerSlot?: React.ReactNode;
}

export const CourseCard = ({ course, onSelect, footerSlot }: CourseCardProps) => (
  <Card className="flex flex-col gap-4">
    <CardHeader className="pt-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Badge className="mb-2">{course.languageLevel}</Badge>
          <h3 className="text-lg font-semibold text-slate-900">{course.title}</h3>
          <p className="mt-1 text-sm text-slate-500 line-clamp-2">{course.description}</p>
        </div>
        <span className="text-sm font-semibold text-slate-500">{formatDuration(course.durationMinutes)}</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {course.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
          >
            {tag}
          </span>
        ))}
      </div>
    </CardHeader>
    <CardFooter className="pt-0">
      {footerSlot ?? (
        <Button variant="secondary" onClick={() => onSelect?.(course.id)} className="w-full">
          View course
        </Button>
      )}
    </CardFooter>
  </Card>
);

export interface LessonListProps {
  lessons: Lesson[];
  activeLessonId?: string;
  onSelect?: (lesson: Lesson) => void;
}

export const LessonList = ({ lessons, activeLessonId, onSelect }: LessonListProps) => (
  <div className="space-y-3">
    {lessons.map((lesson) => {
      const isActive = lesson.id === activeLessonId;
      return (
        <button
          key={lesson.id}
          onClick={() => onSelect?.(lesson)}
          className={cn(
            'w-full rounded-2xl border px-4 py-3 text-left transition',
            isActive
              ? 'border-brand bg-brand text-white shadow-card'
              : 'border-slate-200 bg-white text-slate-700 hover:border-brand/50 hover:bg-slate-50',
          )}
        >
          <p className="text-sm font-semibold">{lesson.title}</p>
          <p className={cn('text-xs', isActive ? 'text-white/70' : 'text-slate-500')}>
            {lesson.description}
          </p>
        </button>
      );
    })}
  </div>
);

export interface AssignmentListProps {
  assignments: Assignment[];
}

export const AssignmentList = ({ assignments }: AssignmentListProps) => {
  if (!assignments.length) {
    return <p className="text-sm text-slate-500">No assignments for this lesson.</p>;
  }

  return (
    <div className="space-y-3">
      {assignments.map((assignment) => (
        <div
          key={assignment.id}
          className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
        >
          <p className="text-sm font-semibold text-slate-900">{assignment.title}</p>
          <p className="text-xs text-slate-500">{assignment.description}</p>
          <p className="mt-2 text-xs font-medium text-slate-600">
            Due · {toDisplayDate(assignment.dueDate)}
          </p>
        </div>
      ))}
    </div>
  );
};

export interface CommentThreadProps {
  comments: LessonComment[];
  currentProfileId: string;
}

export const CommentThread = ({ comments, currentProfileId }: CommentThreadProps) => {
  if (!comments.length) {
    return <p className="text-sm text-slate-500">Be the first to start a discussion.</p>;
  }

  return (
    <ul className="space-y-4">
      {comments.map((comment) => (
        <li
          key={comment.id}
          className={cn(
            'rounded-2xl border px-4 py-3 text-sm',
            comment.authorId === currentProfileId ? 'border-brand/40 bg-brand/5' : 'border-slate-200 bg-white',
          )}
        >
          <p className="font-medium text-slate-900">
            {comment.resolved ? 'Instructor' : 'Learner'} · {toDisplayDate(comment.createdAt)}
          </p>
          <p className="mt-1 text-slate-700">{comment.content}</p>
          {comment.resolved && (
            <span className="mt-2 inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand">
              Answered
            </span>
          )}
        </li>
      ))}
    </ul>
  );
};

export interface SessionListProps {
  sessions: ClassSession[];
}

export const SessionList = ({ sessions }: SessionListProps) => {
  if (!sessions.length) {
    return <p className="text-sm text-slate-500">Schedule will appear once sessions are planned.</p>;
  }

  return (
    <ul className="space-y-3">
      {sessions.map((session) => (
        <li
          key={session.id}
          className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm"
        >
          <p className="font-semibold text-slate-900">{formatDateRange(session.startsAt, session.endsAt)}</p>
          <p className="text-xs text-slate-500">
            {session.mode === 'online' ? 'Online · ' : 'In person · '}
            {session.location}
          </p>
        </li>
      ))}
    </ul>
  );
};
