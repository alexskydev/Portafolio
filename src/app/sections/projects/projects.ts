import { Component, computed, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Icon } from '../../shared/icon/icon';
import { RevealOnScrollDirective } from '../../shared/reveal-on-scroll/reveal-on-scroll.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

const ALL_FILTER = 'all';

@Component({
  selector: 'app-projects',
  imports: [SectionHeading, Icon, RevealOnScrollDirective],
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly lang = inject(LanguageService);
  private readonly portfolio = inject(PortfolioService);
  protected readonly projects = this.portfolio.projects;
  protected readonly githubUrl = 'https://github.com/alexskydev?tab=repositories';
  protected readonly activeFilter = signal(ALL_FILTER);

  protected readonly filters = computed(() => {
    const tags = new Set<string>();
    this.projects.forEach((project) => project.tags.forEach((tag) => tags.add(tag)));
    return [ALL_FILTER, ...Array.from(tags).sort()];
  });

  protected readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();
    return filter === ALL_FILTER ? this.projects : this.projects.filter((project) => project.tags.includes(filter));
  });

  protected setFilter(filter: string): void {
    this.activeFilter.set(filter);
  }

  protected filterLabel(filter: string): string {
    return filter === ALL_FILTER ? this.lang.t('projects_filter_all') : filter;
  }
}
