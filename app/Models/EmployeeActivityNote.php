<?php

namespace App\Models;

use App\Models\Concerns\BelongsToAccount;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EmployeeActivityNote extends Model
{
    use BelongsToAccount;

    protected $fillable = [
        'user_id',
        'employee_id',
        'activity_date',
        'title',
        'description',
        'start_time',
        'end_time',
    ];

    protected function casts(): array
    {
        return [
            'activity_date' => 'date',
        ];
    }

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }
}
