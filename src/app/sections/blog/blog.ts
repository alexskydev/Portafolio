import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { RevealOnScrollDirective } from '../../shared/reveal-on-scroll/reveal-on-scroll.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-blog',
  imports: [SectionHeading, RevealOnScrollDirective],
  templateUrl: './blog.html',
})
export class Blog {
  protected readonly lang = inject(LanguageService);
  protected readonly tags = ['.NET', 'JWT', 'Auth', 'Roles', 'C#'];

  protected readonly codeSnippet = `[HttpPost("login")]
public async Task<IActionResult> Login([FromBody] LoginDto dto)
{
    var user = await _authService.ValidateUserAsync(dto);
    var token = _tokenService.CreateToken(new Claim[]
    {
        new(ClaimTypes.NameIdentifier, user.Id),
        new(ClaimTypes.Role, user.Role) // Admin | User | Client
    });
    return Ok(new { token, user });
}`;
}
