import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Comment } from '../../../shared/models/comment.model';
import { mockComments } from './mocks/comments-mock';

@Injectable({ providedIn: 'root' })
export class TicketsCommentsServiceMock {
  getCommentsByTicketId(ticketId: number): Observable<Comment[]> {
    return of(mockComments.filter(c => c.ticketId === ticketId)).pipe(delay(500));
  }

  addComment(ticketId: number, author: string, message: string): Observable<Comment> {
    const newComment: Comment = {
      id: mockComments.length + 1,
      ticketId,
      author,
      message,
      createdAt: new Date().toISOString()
    };
    mockComments.push(newComment);
    return of(newComment).pipe(delay(500));
  }
}