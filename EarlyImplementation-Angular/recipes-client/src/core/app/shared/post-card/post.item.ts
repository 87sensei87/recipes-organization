/*
 * Files        : post.item.ts, post.item.html
 * Description  : Post item. Provides post and appropriate functions.
 * Author       : Kuts Vladyslav Ivanovich
 */

import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Post } from '../../../models/entities/recipes-api/social/post.entity';

@Component
({
  selector: 'rcps-post-item',
  templateUrl: 'post.item.html',
  imports:
  [
    CommonModule
  ],
})
export class PostItem
{
  @Input() public post: Post | undefined;

  @Output() public like = new EventEmitter<void>()
  @Output() public dislike = new EventEmitter<void>()

  public onLike(): void
  { this.like.emit() }

  public onDislike(): void
  { this.dislike.emit() }
}