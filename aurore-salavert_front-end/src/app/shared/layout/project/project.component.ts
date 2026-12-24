import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Project } from '@app/models/frontend/project';
import { canonicalProjectSlug } from '@app/services/project-slug';

@Component({
  selector: 'project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.scss']
})

export class ProjectComponent implements OnInit {
  @Input() project: Project;

  get canonicalSlug(): string { return canonicalProjectSlug(this.project.slug); }

  constructor(
    private route: Router
  ) { }

  ngOnInit(): void {

  }

  public redirectTo(slug: string): void {
    this.route.navigate(['/project', slug]);
  }
}
