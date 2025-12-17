
Add-Type -AssemblyName System.Windows.Forms
$d = New-Object System.Windows.Forms.FolderBrowserDialog
$d.Description = 'Select Root Directory'
$d.ShowNewFolderButton = $true
$d.RootFolder = 'MyComputer'

if ($d.ShowDialog() -eq 'OK') {
    Write-Output $d.SelectedPath
} else {
    Write-Output 'CANCELLED'
}
